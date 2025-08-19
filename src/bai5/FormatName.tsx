import React from "react";

const User = () => {
  function formatName(name: string): string {
    return name;
  }

  return (
    <h2>Họ và tên: {formatName("hongky")}</h2>
  );
}

export default User;
