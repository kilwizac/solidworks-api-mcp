---
type: property
interface: ISMGussetFeatureData
member: UseOffset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.UseOffset

Gets or sets whether to offset the gusset section plane from a specified reference point.

## Signature

```csharp
System.Boolean UseOffset {get; set;}
```

## Return Value

True to offset the gusset section plane, false to not

## Remarks

After setting this property to true, set the offset distance.

If a reference point is not set, the offset is applied to an assumed reference point. For insertion of the first gusset, the assumed reference point is on the end of the sheet metal bend. For second and subsequent gusset insertions, the assumed reference point is on the edge of the gusset last inserted.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ISMGussetFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISMGussetFeatureData.html)

## See Also

- `ISMGussetFeatureData.FlipOffset`
