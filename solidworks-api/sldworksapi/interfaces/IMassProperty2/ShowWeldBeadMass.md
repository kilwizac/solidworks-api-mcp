---
type: property
interface: IMassProperty2
member: ShowWeldBeadMass
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: false
---

# IMassProperty2.ShowWeldBeadMass

Gets or sets whether to calculate weld bead mass.

## Signature

```csharp
System.Boolean ShowWeldBeadMass {get; set;}
```

## Return Value

True to calculate weld bead mass, false to not

## Remarks

After setting this property to true, you can use IMassProperty2::WeldBeadMass.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
