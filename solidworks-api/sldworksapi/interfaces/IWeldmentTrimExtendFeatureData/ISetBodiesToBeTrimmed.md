---
type: method
interface: IWeldmentTrimExtendFeatureData
member: ISetBodiesToBeTrimmed
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IWeldmentTrimExtendFeatureData.ISetBodiesToBeTrimmed

Sets the bodies to trim.

## Signature

```csharp
void ISetBodiesToBeTrimmed(System.Int32 Count, ref Body2 BodiesIn)
```

## Parameters

- `Count` (System.Int32): Number of bodies to trim
- `BodiesIn` (Body2):

  - in-process, unmanaged C++: Pointer to an array of bodies to trim (see Remarks)

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

Only end-trim corner types (swEndConditionTrim) can have multiple bodies to trim. Use IWeldmentTrimExtendFeatureData::CornerType to determine the type of corner.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWeldmentTrimExtendFeatureData.GetBodiesToBeTrimmedCount`
- `IWeldmentTrimExtendFeatureData.IGetBodiesToBeTrimmed`
- `IWeldmentTrimExtendFeatureData.BodiesToBeTrimmed`
