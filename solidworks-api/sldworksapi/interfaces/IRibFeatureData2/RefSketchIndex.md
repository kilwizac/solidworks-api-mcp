---
type: property
interface: IRibFeatureData2
member: RefSketchIndex
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, sketches]
readonly: false
---

# IRibFeatureData2.RefSketchIndex

Gets or sets which sketch segment defines the draft direction of the rib feature.

## Signature

```csharp
System.Int32 RefSketchIndex {get; set;}
```

## Return Value

Index of the sketch segment that defines the draft direction

## Remarks

This property is valid only when IRibFeatureData2::EnableDraft is set to true.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IRibFeatureData2.DraftAngle`
- `IRibFeatureData2.DraftOutward`
