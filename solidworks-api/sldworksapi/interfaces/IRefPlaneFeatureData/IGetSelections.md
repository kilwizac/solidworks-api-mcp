---
type: method
interface: IRefPlaneFeatureData
member: IGetSelections
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
---

# IRefPlaneFeatureData.IGetSelections

Gets the selected entities used to create this reference plane feature.

## Signature

```csharp
System.Object IGetSelections(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of selected entities to use to create this reference plane

## Return Value

- in-process, unmanaged C++: Pointer to an array of entities of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IRefPlaneFeatureData::GetSelectionsCount to get the value for Count.

See Accessing Selections that Define Features for additional details on using this method.

IMPORTANT: Reference planes created in SOLIDWORKS 2010 or later are constraint based; reference planes created in SOLIDWORKS 2009 or earlier are not. See the Remarks section in the IRefPlaneFeatureData interface topic for details about reference planes and this interface.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IRefPlaneFeatureData.Selections`
- `IRefPlaneFeatureData.ISetSelections`
