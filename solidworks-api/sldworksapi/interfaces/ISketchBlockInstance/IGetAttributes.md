---
type: method
interface: ISketchBlockInstance
member: IGetAttributes
returns: Note
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockInstance.IGetAttributes

Gets the attributes for this block instance.

## Signature

```csharp
Note IGetAttributes(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of attributes

## Return Value

- in-process, unmanaged C++: Pointer to an array of notes
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Attributes are notes that have tag names and are not read-only.

Before calling this method, call ISketchBlockInstance::GetAttributeCount to get the value for Count.

Use ISketchBlockInstance::GetAttributeValue to get attribute's value, or use ISketchBlockInstance::SetAttributeValue to set an attribute's value.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockInstance.GetAttributes`
- `ISketchBlockInstance.GetAttributeValue`
- `ISketchBlockInstance.SetAttributeValue`
