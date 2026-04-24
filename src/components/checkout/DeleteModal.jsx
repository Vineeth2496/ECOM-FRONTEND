import { Button, Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'

import { Divider } from '@mui/material';

import { MdClose, MdDone } from "react-icons/md";
import { FaExclamationTriangle, FaTimes } from 'react-icons/fa';

export const DeleteModal = ({
    open, 
    setOpen, 
    title,
    onDeleteHandler,
    loader,
}) => {

  return (
    
    <Dialog open={open} onClose={setOpen} className="relative z-50">
        <DialogBackdrop 
            transition
            className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" 
        />
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <DialogPanel
              transition
              className="relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all md:max-w-[620px] md:min-w-[620px] w-full"
            >
                <div className='absolute right-0 top-0 hidden pr-4 pt-4 sm:block'>
                <button
                    disabled={loader}
                    onClick={() => setOpen(false)}
                    type="button"
                    className="rounded-md bg-white text-gray-400 hover:text-gray-500"
                    >
                        <span className='sr-only'>Close</span>
                        <FaTimes className='h-6 w-6' />
                </button>
                </div>
                <div className='sm:flex sm:items-start'>
                    <div className='mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10'>
                        <FaExclamationTriangle className='text-red-700' />
                    </div>
                    <div className='mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left'>
                        <DialogTitle as="h3" 
                        className="text-base font-semibold font-metropolis leading-6 text-gray-900">
                            {title}
                        </DialogTitle>
                        <div className='mt-2'>
                            <p className='text-sm text-textColor-2 font-metropolis'>
                                Are you sure you want to delete this address? This action cannot be undone.
                            </p>
                        </div>
                    </div>
                </div>

                <div className='mt-5 sm:mt-4 sm:flex sm:flex-row-reverse'>
                    <button
                        disabled={loader}
                        onClick={onDeleteHandler}
                        type="button"
                        className="inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 sm:ml-3 sm:w-auto"
                    >
                        {loader ? "Loading..." : "Delete"}
                    </button>
                    <button
                        disabled={loader}
                        onClick={() => setOpen(false)}
                        type="button"
                        className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                    >
                        Cancel
                    </button>

                </div>
            </DialogPanel>
          </div>
        </div>
    </Dialog>
    
  );
};
