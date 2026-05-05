import { useState, useCallback } from 'react';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import Api from '../helpers/core/Api';

const useCrud = endpoint => {
  const { t } = useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const response = await Api.get(endpoint);
      setData(response.data);
    } catch (error) {
      console.error(error);
      message.error(error.response?.data?.message || t('common.error'));
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  const createItem = async (payload, successMsg = 'Item created successfully') => {
    try {
      await Api.post(endpoint, payload);
      message.success(successMsg);
      fetchAll();
      return true;
    } catch (error) {
      console.error(error);
      message.error(error.response?.data?.message || t('common.error'));
      return false;
    }
  };

  const updateItem = async (id, payload, successMsg = 'Item updated successfully') => {
    try {
      await Api.patch(`${endpoint}/${id}`, payload);
      message.success(successMsg);
      fetchAll();
      return true;
    } catch (error) {
      console.error(error);
      message.error(error.response?.data?.message || t('common.error'));
      return false;
    }
  };

  const deleteItem = async (id, successMsg = 'Item deleted successfully') => {
    try {
      await Api.delete(`${endpoint}/${id}`);
      message.success(successMsg);
      fetchAll();
      return true;
    } catch (error) {
      console.error(error);
      message.error(error.response?.data?.message || t('common.error'));
      return false;
    }
  };

  return {
    data,
    loading,
    fetchAll,
    createItem,
    updateItem,
    deleteItem
  };
};

export default useCrud;
