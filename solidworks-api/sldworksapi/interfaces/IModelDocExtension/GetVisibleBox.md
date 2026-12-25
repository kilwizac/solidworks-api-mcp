---
type: method
interface: IModelDocExtension
member: GetVisibleBox
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, ui]
---

# IModelDocExtension.GetVisibleBox

Gets the visible bounding box set by IModelDocExtension::SetVisibleBox for a part or an assembly.

## Signature

```csharp
System.Boolean GetVisibleBox(out MathPoint UpperLeft, out MathPoint LowerRight)
```

## Parameters

- `UpperLeft` (MathPoint): Upper-left point of the bounding box
- `LowerRight` (MathPoint): Lower-right point of the bounding box

## Return Value

True if the bounding box was set, false if not

## Remarks

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IModelDocExtension.RemoveVisibleBox`
- `IModelDocExtension.SetVisibleBox`
