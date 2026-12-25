---
type: method
interface: IDragOperator
member: CollisionDetection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IDragOperator.CollisionDetection

Sets the collision detection parameters.

## Signature

```csharp
System.Boolean CollisionDetection(System.Object EntityArray, System.Boolean PartOnly, System.Boolean StopAt)
```

## Parameters

- `EntityArray` (System.Object): Array of components for collision detection
- `PartOnly` (System.Boolean): True checks for collisions with only the components that you selected to move, false check for collisions in all affected components
- `StopAt` (System.Boolean): True stops the motion of the component when it touches any other entity, false does not

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDragOperator.CollisionDetectionEnabled`
- `IDragOperator.ICollisionDetection`
