---
type: property
interface: IRenderMaterial
member: NSamples
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.NSamples

Gets or sets the number of samples used to calculate the contribution of the glossy component for illuminating the appearance.

## Signature

```csharp
System.Double NSamples {get; set;}
```

## Return Value

Number of samples used to calculate the contribution of the glossy component

## Remarks

Increasing the sampling rate reduces artifacts but reduces performance. This property is available when the type of material is Satin Finish, Accurate reflections is selected, and Glossy is non-zero.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
