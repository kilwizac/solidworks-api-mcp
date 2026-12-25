---
type: property
interface: ICThread
member: ThreadCallout
returns: Note
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [dimensions]
readonly: true
---

# ICThread.ThreadCallout

Gets the note for this cosmetic thread callout in a drawing.

## Signature

```csharp
Note ThreadCallout {get;}
```

## Return Value

Pointer to the INote object for this cosmetic thread callout in a drawing

## Remarks

By getting the INote interface, you have access to all of its methods and properties, such as the ability to get or set the text or change the text format.

## Availability

SOLIDWORKS 2003 SP1, Revision Number 11.1
