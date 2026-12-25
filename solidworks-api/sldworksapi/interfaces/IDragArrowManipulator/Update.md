---
type: method
interface: IDragArrowManipulator
member: Update
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IDragArrowManipulator.Update

Displays a handle after having modified the length of the handle.

## Signature

```csharp
System.Boolean Update()
```

## Return Value

True if the length of the handle was updated, false if not

## Remarks

To change the length of a handle, use IDragArrowManipulator::Length or IDragArrowManipulator::LengthOppositeDirection, then use this method to see display the modified handle in the graphics area.

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [IDragArrowManipulator](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IDragArrowManipulator.html)

## See Also

- `IDragArrowManipulator.Length`
- `IDragArrowManipulator.LengthOppositeDirection`
