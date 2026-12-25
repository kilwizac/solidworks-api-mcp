---
type: method
interface: IRefPlaneFeatureData
member: GetSelectionsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
---

# IRefPlaneFeatureData.GetSelectionsCount

Gets the number of entities selected to create this reference plane feature.

## Signature

```csharp
System.Int32 GetSelectionsCount()
```

## Return Value

Number of entities selected to create this reference plane feature

## Remarks

Call this method before calling IRefPlaneFeatureData::IGetSelections.

IMPORTANT: Reference planes created in SOLIDWORKS 2010 or later are constraint based; reference planes created in SOLIDWORKS 2009 or earlier are not. See the Remarks section in the IRefPlaneFeatureData interface topic for details about reference planes and this interface.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IRefPlaneFeatureData.ISetSelections`
- `IRefPlaneFeatureData.Selections`
