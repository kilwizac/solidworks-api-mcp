---
type: method
interface: IDrawingComponent
member: IGetChildren
returns: DrawingComponent
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings]
---

# IDrawingComponent.IGetChildren

Gets the child components for this drawing component.

## Signature

```csharp
DrawingComponent IGetChildren(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of drawing component objects that are child components of this drawing component

## Return Value

Array of IDrawingComponent objects that are child components of the drawing component

## Remarks

This method traverses the referenced component tree in a given view. Use IDrawingComponent::Visible to get or set the visibility of individual components in the given view.

Before calling this method, call IDrawingComponent::GetChildrenCount to determine the size of the array.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IDrawingComponent.GetChildren`
