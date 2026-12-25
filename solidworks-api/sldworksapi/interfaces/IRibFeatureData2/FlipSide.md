---
type: property
interface: IRibFeatureData2
member: FlipSide
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IRibFeatureData2.FlipSide

Gets or sets whether material is added to the reverse side of the rib.

## Signature

```csharp
System.Boolean FlipSide {get; set;}
```

## Return Value

True if the material is added to the reverse side of the rib, false if not

## Remarks

Changing the value of this property does not affect geometry until IFeature::ModifyDefinition or IFeature::IModifyDefinition2 is called.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

See the IRibFeatureData2 examples.
