---
type: property
interface: ISketchBlockInstance
member: Scale2
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2007 SP2
categories: [sketches]
readonly: false
---

# ISketchBlockInstance.Scale2

Sets the scale for this block instance.

## Signature

```csharp
System.Double Scale2 {get; set;}
```

## Return Value

Scale: 0.0000001 to 500000 (see Remarks)

## Remarks

The getter of this property is obsolete. It has been superseded by ISketchBlockInstance::GetScale3.

## Availability

SOLIDWORKS 2007 SP2, Revision Number 15.2
