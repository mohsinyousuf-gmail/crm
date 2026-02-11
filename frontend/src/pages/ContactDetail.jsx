import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { contactAPI } from '../services/api';
import { ArrowLeftIcon, PencilIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function ContactDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '' });
  const [saveLoading, setSaveLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchContact();
  }, [id]);

  const fetchContact = async () => {
    setLoading(true);
    try {
      const response = await contactAPI.getContact(id);
      setContact(response.data.contact);
      setFormData({
        name: response.data.contact.name || '',
        email: response.data.contact.email || '',
        mobile: response.data.contact.mobile || ''
      });
    } catch (error) {
      console.error('Error fetching contact:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setEditing(true);
    setError('');
  };

  const handleCancel = () => {
    setEditing(false);
    setFormData({
      name: contact.name || '',
      email: contact.email || '',
      mobile: contact.mobile || ''
    });
    setError('');
  };

  const handleSave = async () => {
    setError('');
    
    if (!formData.email && !formData.mobile) {
      setError('Either email or mobile must be provided');
      return;
    }

    setSaveLoading(true);
    try {
      const response = await contactAPI.updateContact(id, formData);
      setContact(response.data.contact);
      setEditing(false);
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to update contact');
    } finally {
      setSaveLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!contact) {
    return (
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">Contact not found</div>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate('/contacts')}
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
        >
          <ArrowLeftIcon className="mr-2 h-4 w-4" />
          Back to Contacts
        </button>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        {/* Contact Info Header */}
        <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Contact Information
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Personal details and contact history
            </p>
          </div>
          <div>
            {!editing ? (
              <button
                onClick={handleEdit}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <PencilIcon className="-ml-1 mr-2 h-4 w-4" />
                Edit
              </button>
            ) : (
              <div className="flex space-x-3">
                <button
                  onClick={handleCancel}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                >
                  <XMarkIcon className="-ml-1 mr-2 h-4 w-4" />
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saveLoading}
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400"
                >
                  <CheckIcon className="-ml-1 mr-2 h-4 w-4" />
                  {saveLoading ? 'Saving...' : 'Save'}
                </button>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="px-4 py-3 bg-red-50 border-t border-b border-red-200">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {/* Contact Details */}
        <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Name</dt>
              <dd className="mt-1 text-sm text-gray-900">
                {editing ? (
                  <input
                    type="text"
                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                ) : (
                  contact.name || '-'
                )}
              </dd>
            </div>

            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Email</dt>
              <dd className="mt-1 text-sm text-gray-900">
                {editing ? (
                  <input
                    type="email"
                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                ) : (
                  contact.email || '-'
                )}
              </dd>
            </div>

            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Mobile</dt>
              <dd className="mt-1 text-sm text-gray-900">
                {editing ? (
                  <input
                    type="text"
                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  />
                ) : (
                  contact.mobile || '-'
                )}
              </dd>
            </div>

            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Current Source</dt>
              <dd className="mt-1 text-sm">
                <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                  contact.source === 'voice' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                }`}>
                  {contact.source}
                </span>
              </dd>
            </div>

            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Date Created</dt>
              <dd className="mt-1 text-sm text-gray-900">
                {format(new Date(contact.createdAt), 'MMMM dd, yyyy HH:mm')}
              </dd>
            </div>

            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Last Updated</dt>
              <dd className="mt-1 text-sm text-gray-900">
                {format(new Date(contact.updatedAt), 'MMMM dd, yyyy HH:mm')}
              </dd>
            </div>

            {/* Dynamic Fields */}
            {contact.dynamicFields && Object.keys(contact.dynamicFields).length > 0 && (
              <div className="sm:col-span-2">
                <dt className="text-sm font-medium text-gray-500">Additional Information</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  <div className="bg-gray-50 rounded-md p-4">
                    <pre className="text-xs overflow-auto">
                      {JSON.stringify(contact.dynamicFields, null, 2)}
                    </pre>
                  </div>
                </dd>
              </div>
            )}
          </dl>
        </div>

        {/* Contact History */}
        <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
          <h4 className="text-base font-medium text-gray-900 mb-4">Contact History</h4>
          {contact.history && contact.history.length > 0 ? (
            <div className="flow-root">
              <ul className="-mb-8">
                {contact.history.map((item, index) => (
                  <li key={item.id}>
                    <div className="relative pb-8">
                      {index !== contact.history.length - 1 && (
                        <span
                          className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                          aria-hidden="true"
                        />
                      )}
                      <div className="relative flex space-x-3">
                        <div>
                          <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${
                            item.source === 'voice' ? 'bg-blue-500' : 'bg-green-500'
                          }`}>
                            <span className="text-white text-xs font-medium">
                              {item.source === 'voice' ? 'V' : 'W'}
                            </span>
                          </span>
                        </div>
                        <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                          <div>
                            <p className="text-sm text-gray-500">
                              Contact via <span className="font-medium text-gray-900">{item.source}</span>
                            </p>
                            {item.data && (
                              <div className="mt-2 text-xs text-gray-500">
                                <pre className="bg-gray-50 rounded p-2 overflow-auto">
                                  {JSON.stringify(item.data, null, 2)}
                                </pre>
                              </div>
                            )}
                          </div>
                          <div className="whitespace-nowrap text-right text-sm text-gray-500">
                            {format(new Date(item.touchpointDate), 'MMM dd, yyyy HH:mm')}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-sm text-gray-500">No history available</p>
          )}
        </div>
      </div>
    </div>
  );
}
