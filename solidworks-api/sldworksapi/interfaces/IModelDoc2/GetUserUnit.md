---
type: method
interface: IModelDoc2
member: GetUserUnit
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetUserUnit

Gets this document's units settings.

## Signature

```csharp
System.Object GetUserUnit(System.Int32 UnitType)
```

## Parameters

- `UnitType` (System.Int32): Document unit type as defined in swUserUnitsType_e

## Return Value

IUserUnit

## Remarks

The properties of IUserUnit are read only. Set them using the IModelDocExtension::SetUserPreference* methods.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get and Set Document Units (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Units_Example_VB.htm)
- [Get and Set Document Units (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Units_Example_VBNET.htm)
- [Get and Set Document Units (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Units_Example_CSharp.htm)

## See Also

- `IModelDoc2.GetAngularUnits`
- `IModelDoc2.GetUnits`
- `IModelDoc2.IGetAngularUnits`
- `IModelDoc2.IGetUnits`
- `IModelDoc2.IGetUserUnit`
- `IModelDoc2.ISetAngularUnits`
- `IModelDoc2.SetUnits`
- `IModelDoc2.SetAngularUnits`
- `ISldWorks.GetUserUnit`
