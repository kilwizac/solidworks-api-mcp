---
type: property
interface: IThickenFeatureData
member: AutoSelect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
readonly: false
---

# IThickenFeatureData.AutoSelect

Gets or sets whether to automatically select all or only specific bodies for the thicken feature to affect in a multibody part.

## Signature

```csharp
System.Boolean AutoSelect {get; set;}
```

## Return Value

True to automatically select all bodies, false to select specific bodies using IThickenFeatureData::FeatureScopeBodies or IThickenFeatureData::ISetFeatureScopeBodies.

## Remarks

This property is only available when the IThickenFeatureData::FeatureScope property is true. The thicken feature is expanded along the plane on which the feature is created and selects all or only the specified bodies it intersects.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Create Thicken Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Thicken_Feature_Example_VB.htm)

## See Also

- `IThickenFeatureData.IGetFeatureScopeBodies`
- `IThickenFeatureData.FeatureScope`
