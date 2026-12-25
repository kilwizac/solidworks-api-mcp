---
type: property
interface: IDragArrowManipulator
member: AllowFlip
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [ui]
readonly: false
---

# IDragArrowManipulator.AllowFlip

Gets or sets whether the unidirectional handle can change direction when dragged past length = 0.

## Signature

```csharp
System.Boolean AllowFlip {get; set;}
```

## Return Value

True to allow the unidirectional handle to change direction when dragged past length = 0, false to not (see Remarks)

## Remarks

This property is valid only if IDragArrowManipulator::ShowOppositeDirection is false.

## Availability

SOLIDWORKS 2013 SP0 and later

## Examples

- [IDragArrowManipulator](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IDragArrowManipulator.html)
