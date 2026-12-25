---
type: method
interface: IDragOperator
member: ICollisionDetection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IDragOperator.ICollisionDetection

Sets the collision detection parameters.

## Signature

```csharp
System.Boolean ICollisionDetection(System.Int32 Count, ref Component2 ComponentArray, System.Boolean PartOnly, System.Boolean StopAt)
```

## Parameters

- `Count` (System.Int32): Number of components for collision detection
- `ComponentArray` (Component2): Array of components for collision detection
- `PartOnly` (System.Boolean): True checks for collisions with only the components that you selected to move, false check for collisions in all affected components
- `StopAt` (System.Boolean): True stops the motion of the component when it touches any other entity, false does not

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDragOperator.CollisionDetection`
- `IDragOperator.CollisionDetectionEnabled`
