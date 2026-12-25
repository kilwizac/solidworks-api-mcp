---
type: method
interface: ISketch
member: ConstrainAll
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISketch.ConstrainAll

Attempts to solve all of the apparent relations in the sketch and returns the number
of constraints that were added to the sketch.

## Signature

```csharp
System.Int32 ConstrainAll()
```

## Return Value

Number of constraints added

## Remarks

f the sketch already has constraints, then no constraints are added (in the same
way that the user-interface button Constrain All can only be pressed once for a sketch.)

## See Also

- `ISketch.GetConstrainedStatus`
