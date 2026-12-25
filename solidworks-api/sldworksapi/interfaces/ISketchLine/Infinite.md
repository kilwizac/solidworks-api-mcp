---
type: property
interface: ISketchLine
member: Infinite
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: true
---

# ISketchLine.Infinite

Gets whether the line is infinite or finite.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Boolean Infinite {get;}
```

## Return Value

True if the line is infinite, false (finite) if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Make Line Infinite (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Line_Infinite_Example_VB.htm)

## See Also

- `ISketchLine.MakeInfinite`
