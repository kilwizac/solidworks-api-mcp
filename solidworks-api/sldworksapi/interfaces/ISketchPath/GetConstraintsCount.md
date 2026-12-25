---
type: method
interface: ISketchPath
member: GetConstraintsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchPath.GetConstraintsCount

Gets the number of constraints in this sketch path.

## Signature

```csharp
System.Int32 GetConstraintsCount()
```

## Return Value

Number of constraints

## Remarks

Call this method before calling ISketchPath::IGetConstraints to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 SP0 and later

## Examples

- [ISketchPath](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchPath.html)

## See Also

- `ISketchPath.GetConstraints`
