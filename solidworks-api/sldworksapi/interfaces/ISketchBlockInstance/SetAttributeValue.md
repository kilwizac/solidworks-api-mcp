---
type: method
interface: ISketchBlockInstance
member: SetAttributeValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockInstance.SetAttributeValue

Sets the value of the specified attribute for this block instance.

## Signature

```csharp
System.Boolean SetAttributeValue(System.String TagName, System.String Value)
```

## Parameters

- `TagName` (System.String): Tag name of this attribute
- `Value` (System.String): Value for this attribute

## Return Value

True if the attribute's value is set, false if not

## Remarks

Attributes are string notes that have tag names and are not read-only.

Use ISketchBlockInstance::GetAttributes or ISketchBlockInstance::IGetAttributes to the get attributes for this block instance. Use ISketchBlockInstance::GetAttributeValue to get an attribute's value.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
