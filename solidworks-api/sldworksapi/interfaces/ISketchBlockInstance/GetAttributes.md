---
type: method
interface: ISketchBlockInstance
member: GetAttributes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockInstance.GetAttributes

Gets the attributes for this block instance.

## Signature

```csharp
System.Object GetAttributes()
```

## Return Value

Array of attributes (see Remarks)

## Remarks

Attributes are string notes that have tag names and are not read-only.

Use ISketchBlockInstance::GetAttributeValue to get attribute's value, or use ISketchBlockInstance::SetAttributeValue to set an attribute's value.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Block Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Block_Information_Example_VB.htm)

## See Also

- `ISketchBlockInstance.GetAttributeCount`
- `ISketchBlockInstance.IGetAttributes`
