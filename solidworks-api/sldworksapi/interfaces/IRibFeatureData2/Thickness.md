---
type: property
interface: IRibFeatureData2
member: Thickness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IRibFeatureData2.Thickness

Gets or set the overall thickness of the rib.

## Signature

```csharp
System.Double Thickness {get; set;}
```

## Return Value

Thickness of the rib

## Remarks

Changing the value of this property does not affect geometry until IFeature::ModifyDefinition or IFeature::IModifyDefinition2 is called.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

See the IRibFeatureData2 examples.
