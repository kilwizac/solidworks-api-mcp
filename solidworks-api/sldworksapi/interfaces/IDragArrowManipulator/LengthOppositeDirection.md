---
type: property
interface: IDragArrowManipulator
member: LengthOppositeDirection
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
readonly: false
---

# IDragArrowManipulator.LengthOppositeDirection

Gets or sets the length of the opposite handle.

## Signature

```csharp
System.Double LengthOppositeDirection {get; set;}
```

## Return Value

Length of opposite handle

## Remarks

If you change the length of the handle using this property, then use IDragArrowMainpulator::Update to display the modified handle in the graphics area.

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [IDragArrowManipulator](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IDragArrowManipulator.html)

## See Also

- `IDragArrowManipulator.Length`
