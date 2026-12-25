---
type: method
interface: IModelDoc2
member: IGetUserUnit
returns: UserUnit
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IGetUserUnit

Gets this document's units settings.

## Signature

```csharp
UserUnit IGetUserUnit(System.Int32 UnitType)
```

## Parameters

- `UnitType` (System.Int32): Document unit type as defined in swUserUnitsType_e

## Return Value

IUserUnit

## Remarks

The properties of IUserUnit are read only. Set them using the IModelDocExtension::SetUserPreference* methods.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetAngularUnits`
- `IModelDoc2.GetUnits`
- `IModelDoc2.GetUserUnit`
- `IModelDoc2.IGetAngularUnits`
- `IModelDoc2.IGetUnits`
- `IModelDoc2.ISetAngularUnits`
- `IModelDoc2.SetAngularUnits`
- `IModelDoc2.SetUnits`
- `ISldWorks.IGetUserUnit`
