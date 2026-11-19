/*
SmartehMqtt
Copyright (C) 2021-2023 Adrián Romero
This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/

import React, { Children } from "react";
import { Layout } from "antd";

import "./AppHeader.css";

const AppHeader: React.FC<{
    title?: string;
    subtitle?: string;
    children?: React.ReactNode;
}> = ({ title = "SmartehMqtt", subtitle, children }) => {
    return (
        <Layout.Header className="myhAppHeader">
            <img src="./favicon.ico" alt="App Icon" className="w-6 h-6" />
            <span className="myhAppHeader-title">
                {title + (subtitle ? " - " + subtitle : "")}
            </span>
            {Children.count(children) > 0 ? (
                <div className="myhAppHeader-actions">{children}</div>
            ) : null}
        </Layout.Header>
    );
};
export default AppHeader;
