---
type: method
interface: ISketchBlockInstance
member: GetAttributeCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockInstance.GetAttributeCount

Gets the number of attributes for this block instance.

## Signature

```csharp
System.Int32 GetAttributeCount()
```

## Return Value

Number of attributes

## Remarks

Attributes are notes that have tag names and are not read-only.

Call this method before before calling ISketchBlockInstance::IGetAttributes to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockInstance.GetAttributes`
- `ISketchBlockInstance.GetAttributeValue`
- `ISketchBlockInstance.SetAttributeValue`
