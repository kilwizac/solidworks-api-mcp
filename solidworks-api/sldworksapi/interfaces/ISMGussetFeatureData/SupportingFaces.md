---
type: property
interface: ISMGussetFeatureData
member: SupportingFaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, geometry]
readonly: false
---

# ISMGussetFeatureData.SupportingFaces

Gets or sets the legs of this gusset.

## Signature

```csharp
System.Object SupportingFaces {get; set;}
```

## Return Value

Array of one or two faces to which this gusset is attached

## Remarks

See the ISMGussetFeatureData Remarks.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the IFeatureManager::InsertSheetMetalGussetFeature3 examples.

## See Also

- `ISMGussetFeatureData.ReferenceLine`
- `ISMGussetFeatureData.ReferencePoint`
