---
type: method
interface: IFeature
member: DeSelect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, selections]
---

# IFeature.DeSelect

Deselects this feature.

## Signature

```csharp
System.Boolean DeSelect()
```

## Return Value

True if the feature is deselected successfully, false if not

## Remarks

Use IModelDoc2::DeSelectByID instead of this method. This method does not work well when a PropertyManager page is open or a command is running. IModelDoc2::DeSelectByID handles selection correctly whether or not a command is running.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Get Section Properties for Faces from Section Planes (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_Properties_Example_VB.htm)

## See Also

- `IFeature.Select2`
- `IFeature.GetSpecificFeature2`
