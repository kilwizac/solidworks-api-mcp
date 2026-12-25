---
type: method
interface: IWeldmentTrimExtendFeatureData
member: IGetBodiesToBeTrimmed
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IWeldmentTrimExtendFeatureData.IGetBodiesToBeTrimmed

Gets the bodies to trim.

## Signature

```csharp
Body2 IGetBodiesToBeTrimmed(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of bodies to trim

## Return Value

- in-process, unmanaged C++: Pointer to an array of bodies to trim (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Only end-trim corner types (swEndConditionTrim) can have multiple bodies to trim. Use IWeldmentTrimExtendFeatureData::CornerType to determine the type of corner.

Before calling this method, call IWeldmentTrimExtendFeatureData::GetBodiesToBeTrimmedCount to get Count.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWeldmentTrimExtendFeatureData.ISetBodiesToBeTrimmed`
- `IWeldmentTrimExtendFeatureData.BodiesToBeTrimmed`
