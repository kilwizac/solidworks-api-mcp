---
type: property
interface: IBalloonStack
member: Count
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [dimensions]
readonly: true
---

# IBalloonStack.Count

Gets the number of stacked notes in this balloon stack, excluding the master balloon.

## Signature

```csharp
System.Int32 Count {get;}
```

## Return Value

Number of balloons in this balloon stack, excluding the master balloon

## Remarks

This property does not count the master balloon in the stack, only the other stacked notes. Us IBalloonStack::Master to get the master balloon of the stack.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
