---
type: property
interface: IBaseFlangeFeatureData
member: ReverseThickness
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
readonly: false
---

# IBaseFlangeFeatureData.ReverseThickness

Gets or sets the direction in which to thicken the sketch for the base flange feature.

## Signature

```csharp
System.Boolean ReverseThickness {get; set;}
```

## Return Value

True reverses the direction in which to thicken the sketch, false does not

## Remarks

The setter of this property is valid only if IBaseFlangeFeatureData::OverrideDefaultSheetMetalParameters is true and IBaseFlangeFeatureData::UseMaterialSheetMetalParameters is false.

## Availability

SOLIDWORKS 2001 SP2, Revision 9.2

## See Also

- `IBaseFlangeFeatureData.Thickness`
