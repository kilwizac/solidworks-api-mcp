---
type: property
interface: IDragArrowManipulator
member: Origin
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
readonly: false
---

# IDragArrowManipulator.Origin

Gets or sets the origin of the handle.

## Signature

```csharp
MathPoint Origin {get; set;}
```

## Return Value

Pointer to IMathPoint object

## Remarks

Before calling this property to change the origin setting, set IDragArrowManipulator::FixedLength to true.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

See IDragArrowManipulator examples.
