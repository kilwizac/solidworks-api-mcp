---
type: property
interface: ISketchSlot
member: CreationType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [sketches]
readonly: true
---

# ISketchSlot.CreationType

Gets the type of slot.

## Signature

```csharp
System.Int32 CreationType {get;}
```

## Return Value

Type of slot as defined in swSketchSlotCreationType_e

NOTE: Only swSketchSlotCreateType_line or swSketchSlotCreateType_arc are valid return values.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
