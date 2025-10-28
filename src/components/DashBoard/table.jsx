import React from "react";
import { FiArrowUpRight, FiDollarSign, FiMoreHorizontal } from "react-icons/fi";

const Table = () => {
  return (
    <div className="col-span-12   shadow  border border-stone-300 p-4 overflow-auto">
      <div className="flex justify-between ">
        <h3 className="flex items-center mb-4 gap-1 font-semibold">
          <FiDollarSign /> Recent Transaction
        </h3>
        <p className="text-violet-700 cursor-pointer hover:underline">
          See all
        </p>
      </div>

      <table className=" w-full table-auto ">
        <Thead />
        <tbody>
          <TableRow
            cusid={"#48489"}
            sku={"Pro 1 month"}
            date={"Aug 2nd"}
            price={"$19.4"}
            order={1}
          />
          <TableRow
            cusid={"#28389"}
            sku={"Pro 3 month"}
            date={"Aug 2nd"}
            price={"$19.4"}
            order={2}
          />
          <TableRow
            cusid={"#48489"}
            sku={"Pro 5 month"}
            date={"Aug 2nd"}
            price={"$19.4"}
            order={3}
          />
          <TableRow
            cusid={"#46487"}
            sku={"Pro 7 month"}
            date={"Aug 2nd"}
            price={"$19.4"}
            order={4}
          />
          <TableRow
            cusid={"#78589"}
            sku={"Pro 1 year"}
            date={"Aug 2nd"}
            price={"$19.4"}
            order={5}
          />
          <TableRow
            cusid={"#48489"}
            sku={"Pro 2 year"}
            date={"Aug 2nd"}
            price={"$19.4"}
            order={6}
          />
          <TableRow
            cusid={"#48489"}
            sku={"Pro 3 year"}
            date={"Aug 2nd"}
            price={"$19.4"}
            order={7}
          />
        </tbody>
      </table>
    </div>
  );
};

const Thead = () => {
  return (
    <thead>
      <tr className="text-sm font-normal text-stone-500">
        <th className="text-start p-1.5">Customer Id</th>
        <th className="text-start p-1.5">SKU</th>
        <th className="text-start p-1.5">Date</th>
        <th className="text-start p-1.5">Price</th>
        <th className="text-start p-1.5 w-8"></th>
      </tr>
    </thead>
  );
};

const TableRow = ({ cusid, sku, date, price, order }) => {
  return (
    <tr className={`${order % 2 ? "text-sm bg-stone-100" : "text-sm"}`}>
      <td className="p-1">
        <a
          href=""
          className="flex items-center gap-1 text-violet-500 underline"
        >
          {cusid} <FiArrowUpRight />
        </a>
      </td>
      <td className="p-1.5">{sku}</td>
      <td className="p-1.5">{date}</td>
      <td className="p-1.5">{price}</td>
      <td>
        <button className="cursor-pointer size-8 grid place-items-center hover:bg-stone-200 text-sm"><FiMoreHorizontal/></button>
      </td>
    </tr>
  );
};

export default Table;
