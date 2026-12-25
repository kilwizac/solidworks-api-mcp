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

SOLIDWORKS 2007 SP0 and later

## Examples

- [IDragArrowManipulator](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IDragArrowManipulator.html)
