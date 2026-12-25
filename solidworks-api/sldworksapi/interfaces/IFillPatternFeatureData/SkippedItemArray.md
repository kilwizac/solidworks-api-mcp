---
type: property
interface: IFillPatternFeatureData
member: SkippedItemArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.SkippedItemArray

Gets or sets the pattern instances to skip in this fill pattern feature.

## Signature

```csharp
System.Object SkippedItemArray {get; set;}
```

## Return Value

Array of pattern instances to skip (see Remarks)

## Remarks

The array is linear and zero-based and contains the (row_id, column_id) of each pattern instance to skip.

For example,

[row_id_instance1, column_id_instance1, row_id_instance2, column_id_instance2,...]

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0
