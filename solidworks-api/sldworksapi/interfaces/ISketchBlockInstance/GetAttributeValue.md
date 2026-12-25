---
type: method
interface: ISketchBlockInstance
member: GetAttributeValue
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockInstance.GetAttributeValue

Gets the value of the specified attribute for this block instance.

## Signature

```csharp
System.String GetAttributeValue(System.String TagName)
```

## Parameters

- `TagName` (System.String): Tag name of this attribute

## Return Value

Value of this attribute

## Remarks

Attributes are notes that have tag names and are not read-only.

Use ISketchBlockInstance::SetAttributeValue to set an attribute.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockInstance.GetAttributeCount`
- `ISketchBlockInstance.GetAttributes`
- `ISketchBlockInstance.IGetAttributes`
