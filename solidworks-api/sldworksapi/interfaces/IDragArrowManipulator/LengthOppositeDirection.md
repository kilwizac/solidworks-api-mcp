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

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

See IDragArrowManipulator examples.

## See Also

- `IDragArrowManipulator.Length`
