---
type: property
interface: ILocalCircularPatternFeatureData
member: ForceUseSeedConfiguration
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ILocalCircularPatternFeatureData.ForceUseSeedConfiguration

Gets or sets whether to synchronize the configuration of pattern components with the configuration of the seed component in this local circular pattern feature.

## Signature

```csharp
System.Boolean ForceUseSeedConfiguration {get; set;}
```

## Return Value

True to use the seed component configuration for all pattern components, false to not

## Remarks

If this property is set to true, the Referenced configuration section of the Component Properties dialog is disabled, and you cannot use IComponent2::ReferencedConfiguration to change the configuration of a pattern component.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29
