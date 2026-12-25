---
type: property
interface: ILoftFeatureData
member: Profiles
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ILoftFeatureData.Profiles

Gets and sets the profiles for this loft feature.

## Signature

```csharp
System.Object Profiles {get; set;}
```

## Return Value

Profiles for this loft

## Remarks

Each profile returned is a IFeature object. A ISketch object can be extracted from this Feature object by using IFeature::GetSpecificFeature2.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoftFeatureData.GetProfileCount`
- `ILoftFeatureData.IGetProfiles`
- `ILoftFeatureData.ISetProfiles`
