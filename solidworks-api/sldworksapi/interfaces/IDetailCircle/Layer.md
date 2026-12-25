---
type: property
interface: IDetailCircle
member: Layer
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings]
readonly: false
---

# IDetailCircle.Layer

Gets or sets the layer on which the detail circle is on.

## Signature

```csharp
System.String Layer {get; set;}
```

## Return Value

Layer name

## Remarks

An empty string indicates no layer. If you set the layer to a layer name that does not exist, nothing happens.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
