---
type: property
interface: IWeldmentTrimExtendFeatureData
member: BodiesToBeTrimmed
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# IWeldmentTrimExtendFeatureData.BodiesToBeTrimmed

Gets or sets the bodies to trim.

## Signature

```csharp
System.Object BodiesToBeTrimmed {get; set;}
```

## Return Value

Bodies to trim (see Remarks)

## Remarks

Only end-trim corner types (swEndConditionTrim) can have multiple bodies to trim. Use IWeldmentTrimExtendFeatureData::CornerType to determine the type of corner.

You must set the bodies to trim and set the trimming boundary if changing a corner type.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWeldmentTrimExtendFeatureData.GetBodiesToBeTrimmedCount`
- `IWeldmentTrimExtendFeatureData.IGetBodiesToBeTrimmed`
- `IWeldmentTrimExtendFeatureData.ISetBodiesToBeTrimmed`
