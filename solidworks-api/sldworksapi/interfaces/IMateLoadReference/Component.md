---
type: property
interface: IMateLoadReference
member: Component
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [assemblies]
readonly: true
---

# IMateLoadReference.Component

Gets the specified component associated with the mate that owns this load reference.

## Signature

```csharp
Component2 Component(System.Int32 WhichOne) {get;}
```

## Parameters

- `WhichOne` (System.Int32):

  - 0 = Component1

  - 1 = Component2

## Return Value

Component associated with the mate that owns this load reference

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Insert Mate Load Reference (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Mate_Load_Reference_Example_CSharp.htm)
- [Insert Mate Load Reference (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Mate_Load_Reference_Example_VBNET.htm)
- [Insert Mate Load Reference (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Mate_Load_Reference_Example_VB.htm)
