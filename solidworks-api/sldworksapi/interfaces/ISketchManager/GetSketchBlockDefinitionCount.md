---
type: method
interface: ISketchManager
member: GetSketchBlockDefinitionCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchManager.GetSketchBlockDefinitionCount

Gets the number of block definitions in the model.

## Signature

```csharp
System.Int32 GetSketchBlockDefinitionCount()
```

## Return Value

Number of block definitions in the model

## Remarks

Call this method before calling ISketchManager::IGetSketchBlockDefinitions to get the size of the array for that method.

See Block Definitions and Block Instances for details.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchManager.GetSketchBlockDefinitions`
