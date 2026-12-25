---
type: method
interface: IBody2
member: SetMaterialUserName2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents, geometry, ui]
---

# IBody2.SetMaterialUserName2

Sets the material name for this body. This material name is visible to the user.

## Signature

```csharp
System.Boolean SetMaterialUserName2(System.String Name)
```

## Parameters

- `Name` (System.String): Material name

## Return Value

True if the material name is set successfully, false if not

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IBody2.GetMaterialUserName2`
- `IBody2.GetMaterialIdName2`
- `IBody2.GetMaterialPropertyName`
- `IBody2.IRemoveMaterialProperty`
- `IBody2.IGetMaterialPropertyValuesForFace`
- `IBody2.RemoveMaterialProperty`
- `IBody2.SetMaterialIdName2`
- `IBody2.SetMaterialProperty`
- `IBody2.IMaterialPropertyValues2`
- `IBody2.MaterialPropertyValues2`
