---
type: method
interface: IDrawingComponent
member: GetChildrenCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings]
---

# IDrawingComponent.GetChildrenCount

Gets the number of child components for this drawing component.

## Signature

```csharp
System.Int32 GetChildrenCount()
```

## Return Value

Number of child components for this drawing component

## Remarks

Call this method before calling IDrawingComponent::IGetChildren.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Create Section View at Specified Location (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_at_Specified_Location_Example_VB.htm)

## See Also

- `IDrawingComponent.GetChildren`
