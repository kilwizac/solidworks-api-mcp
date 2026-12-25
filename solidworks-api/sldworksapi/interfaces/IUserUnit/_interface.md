---
type: interface
interface: IUserUnit
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents, ui]
---

# IUserUnit

Allows you to manage units.

## Remarks

| If you obtain IUserUnit using... | Then IUserUnit's properties are... |
|---|---|
| IModelDoc2 | Read only and persistent. Use IModelDocExtension::SetUserPreference* methods to set the units properties of a document. |
| ISldWorks | Read-write, but not persistent. The instance of IUserUnit returned by ISldWorks is empty and not tied to any document. Use this instance as a template to store units properties at runtime. |

NOTE: Use this interface instead of mo_UserUnits.h file in public_documents\appcomm of your SOLIDWORKS installation. If you previously used mo_UserUnits.h, you should change your applications to use this interface.

## Examples

- [Get and Set Document Units (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Units_Example_VB.htm)
- [Get and Set Document Units (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Units_Example_VBNET.htm)
- [Get and Set Document Units (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Units_Example_CSharp.htm)

## Accessors

- `IModelDoc2.GetUserUnit`
- `IModelDoc2.IGetUserUnit`
- `ISldWorks.GetUserUnit`
- `ISldWorks.IGetUserUnit`
