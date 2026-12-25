---
type: property
interface: IMassProperty2
member: Density
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: true
---

# IMassProperty2.Density

Gets the density of selected components/bodies.

## Signature

```csharp
System.Double Density {get;}
```

## Return Value

Density

## Remarks

If the density varies across components in a model:

Density = (Mass / Volume)

If IMassProperty2::IncludeHiddenBodiesOrComponents is reset, then call IMassProperty2::Recalculate before using this property.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## Examples

See the IMassProperty2 examples.
