"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { getData } from "@/lib/features/product/poductSlice";

export default function ProductPage() {
    const dispatch = useAppDispatch();

    const { item, loading } = useAppSelector(
        (state) => state.product
    );

    useEffect(() => {
        dispatch(getData());
    }, [dispatch]);

    return (
        <div>
            <h1>Products</h1>

            {loading ? (
                <p>Loading...</p>
            ) : (
                item.map((product) => (
                    <div key={product.id}>
                        <h3>{product.title}</h3>
                        <p>{product.description}</p>
                    </div>
                ))
            )}
        </div>
    );
}