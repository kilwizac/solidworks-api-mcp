---
type: method
interface: IModelDoc2
member: CreateLinearSketchStepAndRepeat
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.CreateLinearSketchStepAndRepeat

Obsolete. Superseded by ISketchManager::CreateLinearSketchStepAndRepeat.

## Signature

```csharp
System.Boolean CreateLinearSketchStepAndRepeat(System.Int32 NumX, System.Int32 NumY, System.Double SpacingX, System.Double SpacingY, System.Double AngleX, System.Double AngleY, System.String DeleteInstances)
```

## Parameters

- `NumX` (System.Int32): Total number of instances along direction 1, including the seed
- `NumY` (System.Int32): Total number of instances along direction 2, including the seed
- `SpacingX` (System.Double): Spacing between instances along direction 1
- `SpacingY` (System.Double): Spacing between instances along direction 2
- `AngleX` (System.Double): Relative to the X axis, the angle for direction 1
- `AngleY` (System.Double): Relative to the X axis, the angle for direction 2
- `DeleteInstances` (System.String): Number of instances to delete passed as a string in the format: "(a) (b) (c) "

## Return Value

True if the sketch pattern was created successfully, false otherwise

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.CreateCircularSketchStepAndRepeat`
