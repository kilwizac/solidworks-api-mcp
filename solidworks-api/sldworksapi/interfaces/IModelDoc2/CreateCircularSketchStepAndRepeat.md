---
type: method
interface: IModelDoc2
member: CreateCircularSketchStepAndRepeat
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.CreateCircularSketchStepAndRepeat

Obsolete. Superseded by ISketchManager::CreateCircularSketchStepAndRepeat.

## Signature

```csharp
System.Boolean CreateCircularSketchStepAndRepeat(System.Double ArcRadius, System.Double ArcAngle, System.Int32 PatternNum, System.Double PatternSpacing, System.Boolean PatternRotate, System.String DeleteInstances)
```

## Parameters

- `ArcRadius` (System.Double): Radius to be used in the circular sketch pattern
- `ArcAngle` (System.Double): Angle relative to the sketch entities being patterned
- `PatternNum` (System.Int32): Total number of instances, including the seed geometry
- `PatternSpacing` (System.Double): Spacing between pattern instances in radians
- `PatternRotate` (System.Boolean): True to rotate the pattern, false to not
- `DeleteInstances` (System.String): Number of instances to delete passed as a string formatted as: "(a) (b) (c) "

## Return Value

True if the sketch pattern was created successfully, false otherwise

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.CreateLinearSketchStepAndRepeat`
