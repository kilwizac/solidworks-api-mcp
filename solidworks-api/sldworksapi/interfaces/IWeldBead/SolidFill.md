---
type: property
interface: IWeldBead
member: SolidFill
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP3
categories: [dimensions]
readonly: false
---

# IWeldBead.SolidFill

Gets or sets whether to fill the weld bead annotation.

## Signature

```csharp
System.Boolean SolidFill {get; set;}
```

## Return Value

True to fill the weld bead, false to not (see Remarks)

## Remarks

To get the triangular-shaped weld treatment, use the polygon-related IDisplayData APIs, which provide you with the geometry information. See the example for more information.

## Availability

SOLIDWORKS 2007 SP3, Revision Number 15.3

## Examples

See the IWeldBead examples.
