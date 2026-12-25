---
type: property
interface: IAdvancedHoleFeatureData
member: CustomizeCallout
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IAdvancedHoleFeatureData.CustomizeCallout

Gets or sets whether to customize the hole callouts of the elements of this Advanced Hole.

## Signature

```csharp
System.Boolean CustomizeCallout {get; set;}
```

## Return Value

True to customize hole callouts, false to use default hole callouts

## Remarks

If you set this property to true, use IAdvancedHoleElementData::CalloutString to customize the hole callouts.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IAdvancedHoleFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAdvancedHoleFeatureData.html)
